import re,sys
def segs(path, rel=22.0, mingap=0.25, minlen=0.12):
    t=None; vals=[]
    for line in open(path):
        m=re.match(r'frame:\d+\s+pts:\d+\s+pts_time:([\d.]+)',line)
        if m: t=float(m.group(1)); continue
        m=re.search(r'RMS_level=(-?[\d.]+|-inf)',line)
        if m and t is not None:
            v=m.group(1); vals.append((t,-99.0 if v=='-inf' else float(v)))
    if not vals: return [],0,0
    step=(vals[-1][0]-vals[0][0])/max(1,len(vals)-1)
    peak=max(v for _,v in vals); th=peak-rel
    out=[];on=False
    for t,v in vals:
        if v>th and not on: on=True; st=t
        elif v<=th and on:
            on=False
            if t-st>=minlen: out.append((st,t))
    if on: out.append((st,vals[-1][0]+step))
    mg=[]
    for a,b in out:
        if mg and a-mg[-1][1]<mingap: mg[-1]=(mg[-1][0],b)
        else: mg.append((a,b))
    return mg,peak,step
if __name__=='__main__':
    for p in sys.argv[1:]:
        s,peak,step=segs(p)
        print('%-28s step %.4fs  peak %.1f'%(p.split("/")[-1],step,peak))
        for a,b in s: print('    %.3f - %.3f   (%.3f s)'%(a,b,b-a))
