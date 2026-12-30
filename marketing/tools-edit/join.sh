# join.sh 1 2 3 ... : b<번호>.mp4 를 순서대로 이어 body.mp4
source fn.sh; IN=""; F=""; C=""; k=0; for i in "$@"; do echo -n "$i:$(ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 b$i.mp4) "; IN="$IN -i b$i.mp4"; F="$F[$k:v]setsar=1[c$k];"; C="$C[c$k]"; k=$((k+1)); done; echo
ffmpeg -v error -y $IN -filter_complex "$F${C}concat=n=$k:v=1:a=0[v]" -map "[v]" $E body.mp4; ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 body.mp4
