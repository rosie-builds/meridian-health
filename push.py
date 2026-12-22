import base64, json, os, subprocess, sys, urllib.request, urllib.error

TOK = open('/home/sandbox/.vault/github-rosie-builds-3bd4b2/password').read().strip()
OWNER = 'rosie-builds'
REPO = 'meridian-health'
DESC = 'Meridian Health — a global academic medical centre. React + Vite hospital-group site: departments, consultant directory, booking flow, patient portal preview, EN/AR with light/dark.'
HOME = 'https://meridian-health-delta.vercel.app'
ROOT = '/workspace/meridian'


def api(path, method='GET', data=None, accept='application/vnd.github+json'):
    url = 'https://api.github.com' + path
    body = json.dumps(data).encode() if data is not None else None
    req = urllib.request.Request(url, data=body, method=method)
    req.add_header('Authorization', 'Basic ' + base64.b64encode((OWNER + ':' + TOK).encode()).decode())
    req.add_header('Accept', accept)
    req.add_header('Content-Type', 'application/json')
    req.add_header('User-Agent', 'instinct-agent')
    try:
        with urllib.request.urlopen(req) as r:
            raw = r.read()
            return r.status, (json.loads(raw) if raw else None)
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read() or b'{}')


# 1. create repo (idempotent)
status, repo = api('/repos/%s/%s' % (OWNER, REPO))
if status == 404:
    status, repo = api('/user/repos', 'POST', {
        'name': REPO, 'description': DESC, 'homepage': HOME,
        'private': False, 'has_issues': True, 'has_wiki': False, 'auto_init': False,
    })
    print('created repo', status)
else:
    print('repo exists', status)
    api('/repos/%s/%s' % (OWNER, REPO), 'PATCH', {'description': DESC, 'homepage': HOME})

# 2. collect files
skip_dirs = {'node_modules', 'dist', 'shots', '.git'}
files = []
for base, dirs, names in os.walk(ROOT):
    dirs[:] = [d for d in dirs if d not in skip_dirs]
    for n in names:
        p = os.path.join(base, n)
        rel = os.path.relpath(p, ROOT)
        if rel.startswith('.env') or rel.endswith('.log'):
            continue
        files.append(rel)
files.sort()
print('files:', len(files))

# 2b. bootstrap the empty repo with one commit via the contents API
status, ref0 = api('/repos/%s/%s/git/refs/heads/main' % (OWNER, REPO))
if status != 200:
    with open(os.path.join(ROOT, 'README.md'), 'rb') as fh:
        readme_b64 = base64.b64encode(fh.read()).decode()
    status, seed = api('/repos/%s/%s/contents/README.md' % (OWNER, REPO), 'PUT', {
        'message': 'Initialise repository', 'content': readme_b64, 'branch': 'main',
    })
    print('bootstrap', status)
    if status not in (200, 201):
        print(seed)
        sys.exit(1)

# 3. blobs
tree = []
for rel in files:
    with open(os.path.join(ROOT, rel), 'rb') as fh:
        content = base64.b64encode(fh.read()).decode()
    status, blob = api('/repos/%s/%s/git/blobs' % (OWNER, REPO), 'POST', {'content': content, 'encoding': 'base64'})
    if status not in (200, 201):
        print('blob failed', rel, status, blob)
        sys.exit(1)
    tree.append({'path': rel, 'mode': '100644', 'type': 'blob', 'sha': blob['sha']})

status, head = api('/repos/%s/%s/git/ref/heads/main' % (OWNER, REPO))
base_commit = api('/repos/%s/%s/git/commits/%s' % (OWNER, REPO, head['object']['sha']))[1]
status, new_tree = api('/repos/%s/%s/git/trees' % (OWNER, REPO), 'POST', {'tree': tree, 'base_tree': base_commit['tree']['sha']})
print('tree', status)
if status not in (200, 201):
    print(new_tree)
    sys.exit(1)

status, commit = api('/repos/%s/%s/git/commits' % (OWNER, REPO), 'POST', {
    'message': 'Meridian Health — hospital group site: 18 departments, consultant directory, booking flow, patient portal, EN/AR, light/dark',
    'tree': new_tree['sha'],
    'parents': [base_commit['sha']],
})
print('commit', status, commit.get('sha'))
if status not in (200, 201):
    print(commit)
    sys.exit(1)

status, ref = api('/repos/%s/%s/git/refs' % (OWNER, REPO), 'POST', {'ref': 'refs/heads/main', 'sha': commit['sha']})
if status not in (200, 201):
    status, ref = api('/repos/%s/%s/git/refs/heads/main' % (OWNER, REPO), 'PATCH', {'sha': commit['sha'], 'force': True})
print('ref', status)

# 4. topics + homepage
api('/repos/%s/%s/topics' % (OWNER, REPO), 'PUT', {'names': ['react', 'vite', 'hospital', 'healthcare', 'website', 'arabic', 'rtl', 'dark-mode']})
api('/repos/%s/%s' % (OWNER, REPO), 'PATCH', {'homepage': HOME})

status, info = api('/repos/%s/%s' % (OWNER, REPO))
print(json.dumps({'full_name': info.get('full_name'), 'private': info.get('private'),
                  'homepage': info.get('homepage'), 'default_branch': info.get('default_branch'),
                  'size_kb': info.get('size')}, indent=2))
print('COMMIT', commit['sha'])
