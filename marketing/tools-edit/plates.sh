# 책장·뷰파인더·카드·앱 화면 (모든 편 공통). 필요: fn.sh pp.mp4 bgsrc.png + assets.js 출력물
source fn.sh; L=/home/user/voca/marketing/library
P(){ ffmpeg -v error -y -stream_loop 3 -i $2 -loop 1 -framerate 25 -i $1 -filter_complex "color=white:s=1080x1920:r=25[w];[w][1:v]overlay=shortest=1,format=gbrp[t];[0:v]setsar=1,format=gbrp[v];[v][t]blend=all_mode=multiply:shortest=1,format=yuv420p" -frames:v $3 $E $4; }
( P page.png pp.mp4 58 b3.mp4; ffmpeg -v error -y -ss 0.4 -i b3.mp4 -frames:v 1 p1.png; convert p1.png cam.png -composite pcam.png
  ffmpeg -v error -y -loop 1 -framerate 25 -i pcam.png -vf "zoompan=z='1+0.0015*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=25,fade=t=out:st=0.68:d=0.12:color=white" -frames:v 22 $E b7.mp4 ) &
P sheet.png $L/plate-card.mp4 54 b4.mp4 &
( convert bgsrc.png -blur 0x40 -modulate 45,50 bg.png
  convert app.png \( +clone -alpha extract -fill black -colorize 100 -fill white -draw "roundrectangle 0,0 782,1247 46,46" \) -alpha off -compose CopyOpacity -composite -resize 940x appr.png
  convert bg.png appr.png -gravity north -geometry +0+300 -composite appfull.png
  ffmpeg -v error -y -loop 1 -framerate 25 -i appfull.png -vf "fade=t=in:st=0:d=0.2:color=white" -frames:v 54 $E b8.mp4 ) & wait
