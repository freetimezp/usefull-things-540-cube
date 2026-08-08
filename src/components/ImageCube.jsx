import { useRef, useState } from "react";
import { images } from "../assets/assets";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP)

const faceTransforms = [
    'rotateY(0deg) translateZ(200px)',
    'rotateY(180deg) translateZ(200px)',
    'rotateY(-90deg) translateZ(200px)',
    'rotateY(90deg) translateZ(200px)',
    'rotateX(90deg) translateZ(200px)',
    'rotateX(-90deg) translateZ(200px)',
];

const ImageCube = () => {

    const cubeRef = useRef(null);
    const cubeWrapperRef = useRef(null);
    const [hoveredImage, setHoveredImage] = useState(null);

    useGSAP(() => {
        gsap.to(cubeRef.current, {
            rotationX: 360,
            rotationY: 360,
            duration: 10,
            ease: "none",
            repeat: -1,
        })
    }, { scope: cubeRef })

    useGSAP(() => {
        gsap.to(cubeWrapperRef.current, {
            scale: hoveredImage ? 1.2 : 1.0,
            duration: 0.4,
            ease: "power2.out"
        })
    }, [ hoveredImage ])

    const totalFaces = 6;
    const slotsPerFace = 9;

    const leftColumnImages = Array.from({ length: 6 }, (_,i) => images[i % images.length])
    const rightColumnImages = Array.from({ length: 6 }, (_,i) => images[(i + 6) % images.length])
    

    return (
        <section
            className="w-screen h-screen bg-black flex justify-between items-center px-12 overflow-hidden select-none"
        >
            <div
                className="flex flex-col gap-3 w-32 z-10"
            >
                {leftColumnImages.map((asset, index) => (
                    <div
                        key={index}
                        className={`w-full h-20 overflow-hidden rounded border translate-all duration-300 cursor-pointer ${ hoveredImage === asset.image ? "border-white scale-105" : "border-neutral-800 opacity-60 hover:opacity-100" }`}
                        onMouseEnter={() => setHoveredImage(asset.image)}
                        onMouseLeave={() => setHoveredImage(null)}
                    >
                        <img 
                            className="w-full h-full object-cover"
                            src={asset.image} alt="" />
                    </div>
                ))}
            </div>

            <div
                ref={cubeWrapperRef}
                className="w-100 h-100 flex justify-center items-center raw-3d-container" style={{ perspective: "1200px" }}
            >
                <div
                ref={cubeRef}
                className="w-full h-full relative" 
                style={{ transformStyle: "preserve-3d"}}
            >
                {Array.from({ length: totalFaces }).map((_, faceId) => (
                    <div
                        key={faceId}
                        className="absolute w-92 h-92 grid grid-cols-3 grid-rows-3 gap-5"
                        style={{ 
                            transform: faceTransforms[faceId], transformStyle: "preserve-3d"
                        }}
                    >
                        {Array.from({ length: slotsPerFace }).map((_,imgId) =>{
                            const globalIndex = faceId * slotsPerFace + imgId
                            const currentAsset = images[globalIndex % images.length];

                            const isAnyHovered = hoveredImage !== null
                            const isThisImageHovered = hoveredImage === currentAsset.image
                            const shouldDim = isAnyHovered && !isThisImageHovered

                            return (
                                <div
                                    key={imgId}
                                    className="w-full h-full relative"
                                    style={{ transformStyle: "preserve-3d" }}
                                >
                                    <div
                                        className="absolute inset-0 transition-opacity duration-500"
                                        style={{ 
                                            backfaceVisibility: "hidden",
                                            opacity: shouldDim ? 0.15: 1.0,
                                        }}
                                    >
                                        <img 
                                            className="w-full rounded-sm h-full object-cover block"
                                            src={currentAsset.image} alt="" />
                                    </div>
                                    <div
                                        className="absolute inset-0 bg-black transition-opacity duration-500"
                                        style={{
                                            transform: "rotateY(180deg)",
                                            backfaceVisibility: "hidden",
                                            opacity: shouldDim ? 0.15 : 1.0
                                        }}
                                    >
                                        <img 
                                            className={`w-full h-full object-cover block transition-all duration-500 ${ isThisImageHovered ? 'opacity-100 grayscale-0 brightness-100' : "opacity-100 grayscale brightness-50"}`}
                                            src={currentAsset.image} alt="" />
                                    </div>
                                </div>
                            )
                        } )}
                    </div>
                ))}
                </div>
            </div>

            <div className="flex flex-col gap-3 w-32 z-10">
                {rightColumnImages.map((asset, idx) => (
                <div 
                    key={`right-${idx}`} 
                    className={`w-full h-20 overflow-hidden rounded border transition-all duration-300 cursor-pointer ${
                    hoveredImage === asset.image ? 'border-white scale-105' : 'border-neutral-800 opacity-60 hover:opacity-100'
                    }`}
                    onMouseEnter={() => setHoveredImage(asset.image)}
                    onMouseLeave={() => setHoveredImage(null)}
                >
                    <img src={asset.image} alt="" className="w-full h-full object-cover" />
                </div>
                ))}
            </div>
        </section>
    )
}

export default ImageCube