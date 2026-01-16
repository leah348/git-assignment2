const ThumnailsContainer = document.querySelector(".thumbnails");
const bigDisplay = document.getElementById("bigDisplay");

const image = [
  {
    src: "https://plus.unsplash.com/premium_photo-1694475163305-69050e25af54?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Gateway of India",
  },
  {
    src: "https://images.unsplash.com/photo-1545126178-862cdb469409?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Hawa Mahel",
  },

  {
    src: "https://plus.unsplash.com/premium_photo-1697729686580-91cb90cdb7b6?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Nakki lake",
  },
  {
    src: "https://plus.unsplash.com/premium_photo-1697730421382-bc8dd92f83ba?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D",
    alt: "Night view of Jodhpur Rajasthan",
  },
];

function creatThumbnails() {
  for (let i = 0; i < image.length; i++) {
    const imgElement = document.createElement("img");
    imgElement.src = image[i].src;
    imgElement.alt = image[i].alt;

    imgElement.setAttribute("click", "button");
    imgElement.setAttribute("tabindex", "0");
    imgElement.setAttribute("aria-lable", image[i].alt);

    imgElement.addEventListener("click", function () {
      console.log(image[i]);
      createBigimage(image[i]);
    });
    ThumnailsContainer.append(imgElement);
  }
}

creatThumbnails();

function createBigimage(a) {
  bigDisplay.innerHTML = ""; // it will delet the image before adding new image
  const bigimage = document.createElement("img");

  bigimage.src = a.src;
  bigimage.alt = a.alt;

  bigDisplay.append(bigimage);
}
