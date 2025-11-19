// .........fetching mails from backend......//

async function fetchMails(no) {
  try {
    const response = await fetch("http://localhost:8000/api/mail/getAll");
    const mails = await response.json();
    mails.forEach((mail, index) => {
      const editedBody = editBody(mail.body);
      const editedTime = editTime(mail.createdAt);
      const editedSender = editSender(mail.sender);

      const sender = document.getElementById(`sender${index}`);
      sender.innerText = editedSender;

      const bodyElement = document.getElementById(`body${index}`);
      bodyElement.innerText = editedBody;

      const timeElement = document.getElementById(`time${index}`);
      timeElement.innerText = editedTime;
    })


  } catch (error) {
    console.log(error);
  }
}

const editBody = (body) => {
  body = body.replaceAll("\n", "");

  if (body.length >= 100) {
    body = body.substring(0, 100);

  }

  return body;
}


const editSender = (sender) => {
  let senderedit = sender.split('@')[0];
  return senderedit.charAt(0).toUpperCase() + senderedit.slice(1);
}


const editTime = (time) => {
  return time.substring(11, 16);
}
fetchMails();


// ----------hover-------&--------click-----------//


const starImgs = document.querySelectorAll('.emptystarmail img');
const boxImgs = document.querySelectorAll('.emptycheckbox img');
const starred = document.getElementById("row2no");
const deleteclick = document.querySelectorAll(".deleteclick");
const rows = document.querySelectorAll(".rows");
const inbox=document.querySelector("#row1no");
console.log(rows);
console.log(deleteclick)
let count = 0;
let notifications=15;


deleteclick.forEach((deleteimg, index) => {
  deleteimg.addEventListener('click', () => {
    rows[index].style.display = "none";
    notifications--;
    noti(notifications);


  })
})

starImgs.forEach(starImg => {
  starImg.addEventListener('click', () => {

    if (starImg.src.includes('emptystar.png')) {
      starImg.src = 'icons/goldenstar.png';
      count = count + 1;
    } else {
      starImg.src = 'icons/emptystar.png';
      count = count - 1;
    }
    startext(count);
  });
});

const startext = (count) => {
  if (count === 0) {
    row2no.innerText = " ";
  }
  else {
    row2no.innerText = count;
  }

}

boxImgs.forEach(boxImg => {
  boxImg.addEventListener('click', () => {
    if (boxImg.src.includes('checkbox.png')) {
      boxImg.src = 'icons/checkedbox.png';
    } else {
      boxImg.src = 'icons/checkbox.png';
    }
  });
});

const noti=(notifications)=>{
  inbox.innerText=notifications;
}
