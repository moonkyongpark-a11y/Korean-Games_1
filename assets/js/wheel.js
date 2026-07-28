"use strict";

/* ==========================================
   Wheel Engine v2
========================================== */

class Wheel {

    constructor(canvas, words) {

        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");

        this.words = words;

        this.radius = 280;

        this.cx = canvas.width / 2;
        this.cy = canvas.height / 2;

        this.angle = 0;

        this.colors = [

            "#F44336",
            "#FF9800",
            "#FDD835",
            "#66BB6A",
            "#26C6DA",
            "#42A5F5",
            "#5C6BC0",
            "#8E24AA",
            "#EC407A",
            "#8D6E63"

        ];

    }

    setWords(words){

        this.words = words;

    }

    setAngle(angle){

        this.angle = angle;

    }

    draw(){

        const ctx = this.ctx;

        const cx = this.cx;
        const cy = this.cy;
        const r = this.radius;

        ctx.clearRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );

        if(this.words.length===0) return;

        const slice =
            Math.PI*2/this.words.length;

        for(let i=0;i<this.words.length;i++){

            const start =
                this.angle+i*slice;

            const end =
                start+slice;

            /* ===================
               조각
            ==================== */

            ctx.beginPath();

            ctx.moveTo(cx,cy);

            ctx.arc(
                cx,
                cy,
                r,
                start,
                end
            );

            ctx.fillStyle =
                this.colors[
                    i%this.colors.length
                ];

            ctx.fill();

            /* ===================
               글자
            ==================== */

            const mid =
                start+slice/2;

            const tx =
                cx+
                Math.cos(mid)*(r*0.72);

            const ty =
                cy+
                Math.sin(mid)*(r*0.72);

            ctx.save();

            ctx.translate(tx,ty);

            let rotation =
                mid+Math.PI/2;

            if(
                rotation>
                Math.PI/2 &&
                rotation<
                Math.PI*1.5
            ){
                rotation+=Math.PI;
            }

            ctx.rotate(rotation);

            ctx.fillStyle="white";

            ctx.font=
                "bold 24px 'Malgun Gothic'";

            ctx.textAlign="center";

            ctx.textBaseline="middle";

            ctx.shadowColor="black";
            ctx.shadowBlur=8;

            ctx.fillText(
                this.words[i],
                0,
                0
            );

            ctx.restore();

        }

        /* ===================
           중앙 원
        ==================== */

        ctx.beginPath();

        ctx.arc(
            cx,
            cy,
            42,
            0,
            Math.PI*2
        );

        ctx.fillStyle="#FFD54F";

        ctx.fill();

        ctx.lineWidth=6;

        ctx.strokeStyle="#FFF176";

        ctx.stroke();

    }

}