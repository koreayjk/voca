#!/bin/bash
# ko-cat-01-address 를 만든 조립 순서. raw.mp4(렌더) · music.mp3 · assets.js 출력물이 있는 폴더에서 돌린다.
# 숫자(프레임)는 영상마다 다르다. 컷 경계와 발화 구간을 새로 재고 바꾼다.
set -e
E="-r 25 -c:v libx264 -crf 14 -preset veryfast -pix_fmt yuv420p -an"
T(){ echo "trim=start_frame=$1:end_frame=$2,setpts=PTS-STARTPTS"; }
# 빈 종이 + 글자 = 곱하기 합성. $1 글자PNG $2 시작 $3 끝 $4 출력프레임수 $5 출력
paper(){ ffmpeg -v error -y -i raw.mp4 -loop 1 -framerate 25 -i $1 -filter_complex "color=white:s=1080x1920:r=25[w];[w][1:v]overlay=shortest=1,format=gbrp[t];[0:v]$(T $2 $3),setpts=PTS*$4/$(($3-$2)),fps=25,tpad=stop_mode=clone:stop_duration=1,format=gbrp[v];[v][t]blend=all_mode=multiply,format=yuv420p" -frames:v $4 $E $5; }
cut(){ ffmpeg -v error -y -i raw.mp4 -vf "$(T $1 $2)" $E $3; }
ffmpeg -v error -y -i raw.mp4 -vf "select='eq(n,181)+eq(n,458)'" -vsync 0 k%d.png
convert k1.png \( page.png -background white -flatten \) -compose multiply -composite -compose over cam.png -composite pcam.png
convert k2.png -blur 0x40 -modulate 42,45 bg.png
convert app.png \( +clone -alpha extract -fill black -colorize 100 -fill white -draw "roundrectangle 0,0 782,1247 46,46" \) -alpha off -compose CopyOpacity -composite -resize 940x appr.png
convert bg.png appr.png -gravity north -geometry +0+300 -composite appfull.png
cut 0 66 b1.mp4 & cut 106 180 b2.mp4 & paper page.png 181 217 62 b3.mp4 & paper sheet.png 219 275 56 b4.mp4 & wait
cut 302 412 b5.mp4 & cut 421 459 b6.mp4 & cut 535 670 b9.mp4 &
ffmpeg -v error -y -loop 1 -framerate 25 -i pcam.png -vf "zoompan=z='1+0.0015*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=25,fade=t=out:st=0.68:d=0.12:color=white" -frames:v 22 $E b7.mp4 & wait
ffmpeg -v error -y -loop 1 -framerate 25 -i appfull.png -vf "fade=t=in:st=0:d=0.2:color=white" -frames:v 56 $E b8.mp4 &
ffmpeg -v error -y -i raw.mp4 -vf "$(T 680 754),tpad=stop_mode=clone:stop=12" -frames:v 86 $E b10.mp4 & wait
IN=""; F=""; C=""; for i in $(seq 10); do IN="$IN -i b$i.mp4"; F="$F[$((i-1)):v]setsar=1[c$i];"; C="$C[c$i]"; done
ffmpeg -v error -y $IN -filter_complex "$F${C}concat=n=10:v=1:a=0[v]" -map "[v]" $E body.mp4
bash mix.sh 0            # → mix.wav (완성 음성) · dlg.wav (대사만)
bash fin.sh yt & bash fin.sh ig & wait
