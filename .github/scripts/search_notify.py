"""게시할 때 검색엔진에 알리기.
sitemap: 페이지별 마지막 수정 날짜(lastmod)를 git 기록에서 채운다. 구글은 이 날짜를 보고 다시 읽는다.
notify : 바뀐 페이지 주소를 네이버(IndexNow)에 보낸다. 아래 키는 공개용 확인 값이며 비밀이 아니다.
"""
import json, re, subprocess, sys, time, urllib.request

HOST = 'www.baroah.co.kr'
KEY = 'b9075efb4c5f147cb050c746bd077191'
ENDPOINT = 'https://searchadvisor.naver.com/indexnow'
UA = {'User-Agent': 'site-search-notify/1.0'}


def git(*a):
    return subprocess.run(['git', *a], capture_output=True, text=True, check=True).stdout.strip()


def urls():
    return re.findall(r'<loc>([^<]+)</loc>', open('sitemap.xml', encoding='utf-8').read())


def path_of(url):
    return url.split(HOST + '/', 1)[1] + 'index.html'


def sitemap():
    s = open('sitemap.xml', encoding='utf-8').read()

    def one(m):
        day = git('log', '-1', '--format=%cs', '--', path_of(m[1]))
        return f'<url><loc>{m[1]}</loc>' + (f'<lastmod>{day}</lastmod>' if day else '') + '</url>'

    open('sitemap.xml', 'w', encoding='utf-8').write(re.sub(r'<url><loc>([^<]+)</loc>(?:<lastmod>[^<]*</lastmod>)?</url>', one, s))


def changed(before):
    """이번 게시에서 바뀐 페이지. 비교할 이전 버전이 없으면(수동 실행) 전체."""
    if not before or set(before) == {'0'}:
        return urls()
    files = set(git('diff', '--name-only', before, 'HEAD').split('\n'))
    if files & {f'{KEY}.txt', '.github/scripts/search_notify.py'}:  # 설치하거나 고친 때는 전체를 한 번 알린다
        return urls()
    return [u for u in urls() if path_of(u) in files]


def wait_live(targets):
    # 확인용 키 파일이 게시되기 전에 보내면 네이버가 거절한다
    pairs = [(u, path_of(u)) for u in targets] + [(f'https://{HOST}/{KEY}.txt', f'{KEY}.txt')]
    for _ in range(40):
        try:
            if all(urllib.request.urlopen(urllib.request.Request(u + f'?t={time.time()}', headers=UA), timeout=20).read()
                   == open(p, 'rb').read() for u, p in pairs):
                return True
        except OSError:
            pass
        time.sleep(15)
    return False


def notify(before, dry=False):
    targets = changed(before)
    if not targets:
        print('바뀐 페이지가 없어 알리지 않습니다.')
        return
    print('\n'.join(targets))
    if dry:
        return
    if not wait_live(targets):
        sys.exit('게시가 확인되지 않아 알리지 않았습니다.')
    body = json.dumps({'host': HOST, 'key': KEY, 'keyLocation': f'https://{HOST}/{KEY}.txt', 'urlList': targets}).encode()
    req = urllib.request.Request(ENDPOINT, data=body, headers={**UA, 'Content-Type': 'application/json; charset=utf-8'})
    with urllib.request.urlopen(req, timeout=30) as r:
        print('네이버 응답', r.status)


if __name__ == '__main__':
    if sys.argv[1] == 'sitemap':
        sitemap()
    else:
        notify(sys.argv[2] if len(sys.argv) > 2 else '', dry='--dry' in sys.argv)
