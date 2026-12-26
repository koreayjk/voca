ch=$1; N=ko-cat-01-address
L=(s1:0:66 s2:68:138 s3:140:202 s4:202:258 s5a:267:328 s5b:330:368 s6:368:428 s7a:502:571 s7b:571:619 s8b:621:661 s8a:662:705)
I=""; FC=""; p="0:v"; k=1
for e in ${L[@]}; do IFS=: read n a b <<<"$e"; I="$I -i $n.png"; FC="$FC[$p][$k:v]overlay=enable='gte(n,$a)*lt(n,$b)'[o$k];"; p="o$k"; k=$((k+1)); done
ffmpeg -v error -y -i body.mp4 $I -loop 1 -framerate 25 -t 4 -i mean.png -loop 1 -framerate 25 -t 2 -i rev.png -loop 1 -framerate 25 -t 2.8 -i end-$ch.png -i mix.wav -filter_complex "${FC}[$p]setsar=1[bd];[$k:v]format=yuv420p,setsar=1[m];[$((k+1)):v]format=yuv420p,setsar=1[r];[$((k+2)):v]format=yuv420p,setsar=1[z];[bd][m][r][z]concat=n=4:v=1:a=0[v]" -map "[v]" -map $((k+3)):a -r 25 -c:v libx264 -crf 18 -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart $N-$ch.mp4
