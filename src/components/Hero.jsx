import React, { useEffect } from 'react'
import { useRef } from 'react'


export const Hero = () => {
    const videoRef = useRef();
    useEffect(()=>{
        if(videoRef.current) videoRef.current.playbackRate = 2;
    },[])
  return (
    <section id='hero'>
<div>
    <h1>MacBook Pro</h1>
    <img src="/title.png" alt="" />
</div>

<video ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline ></video>

<button>Achetez</button>
    </section>
  )
}
