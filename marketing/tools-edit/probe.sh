#!/bin/bash
# 렌더 점검: probe.sh <폴더> [url]  → cuts.txt · rms.txt(0.1초 단위 dB) · g.png(0.5초 간격)
set +m; cd "$1"; [ -n "$2" ] && curl -s -o raw.mp4 "$2"
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate,nb_frames,duration -of csv=p=0 raw.mp4
ffmpeg -hide_banner -nostats -i raw.mp4 -vf "scale=270:-1,select='gt(scene,0.1)',showinfo" -an -f null - 2>&1 | grep -oE "pts_time:[0-9.]+" | paste -sd' ' > cuts.txt &
ffmpeg -v error -y -i raw.mp4 -vf "fps=2,scale=200:-1,tile=10x5" -frames:v 1 g.png &
(ffmpeg -v error -y -i raw.mp4 -ac 1 -ar 8000 -f s16le a.raw; python3 -c "
import array,math
a=array.array('h',open('a.raw','rb').read())
r=[round(20*math.log10(max(1,math.sqrt(sum(x*x for x in a[i:i+800])/800))/32768)) for i in range(0,len(a)-799,800)]
for s in range(0,len(r),10): print(s//10,r[s:s+10])
" > rms.txt; rm -f a.raw) & wait; cat cuts.txt rms.txt
