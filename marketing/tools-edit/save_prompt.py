# 대화 기록에서 렌더 프롬프트를 찾아 출력: save_prompt.py "<프롬프트 안의 고유 문구>"
import json,sys,glob,os
f=max(glob.glob('/root/.claude/projects/-home-user-voca/*.jsonl'),key=os.path.getmtime); pr=''
for l in open(f):
    if sys.argv[1] not in l: continue
    c=json.loads(l).get('message',{}).get('content')
    for b in c if isinstance(c,list) else []:
        if b.get('type')=='tool_use' and 'generate_video' in b['name']:
            x=b['input']['params']; x=json.loads(x) if isinstance(x,str) else x; pr=x.get('prompt',pr)
print(pr)
