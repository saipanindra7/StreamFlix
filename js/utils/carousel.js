function initializeCarousels(){

    document.querySelectorAll(".movie-section").forEach(section=>{

        const row=section.querySelector(".movie-row");

        const left=section.querySelector(".scroll-left");

        const right=section.querySelector(".scroll-right");

        if(!row || !left || !right){

            return;

        }

        left.addEventListener("click",()=>{

            row.scrollBy({

                left:-900,

                behavior:"smooth"

            });

        });

        right.addEventListener("click",()=>{

            row.scrollBy({

                left:900,

                behavior:"smooth"

            });

        });

    });

}