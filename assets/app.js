const cl = console.log;
const title = document.getElementById('title');
const description = document.getElementById('description');
const userId = document.getElementById('userId');
const addBtn =document.getElementById('addBtn');
const  updateBtn = document.getElementById('updateBtn');
const postForm = document.getElementById('postForm');
const blogContainer = document.getElementById('blogContainer');


let userArr = [];

let baseURL = "https://jsonplaceholder.typicode.com";

function fetchuser(){
    let xhr = new XMLHttpRequest();
    let postURL =`${baseURL}/posts`;

    xhr.open('GET',postURL);
    xhr.send();


    xhr.onload = function (){
        if(xhr.status>=200 && xhr.status<=299){
            userArr = JSON.parse(xhr.response);
            createCards(userArr);
        }else{
            cl("something went wrong");
        }
    };
    xhr.onerror  = function(){
        cl('network error')
    }
}

fetchuser();

function createCards(arr) {
  let result = '';
  arr.forEach(post => {
    result += `
      <div class="col-md-4 mb-3" id="${post.id}">
        <div class="card h-100">
          <div class="card-header">
            <h2 class="h5 mb-0">${post.title}</h2>
          </div>
          <div class="card-body">
            <p>${post.body}</p>
          </div>
          <div class="card-footer d-flex justify-content-between">
            <button class="btn btn-primary btn-sm" onclick="onEdit(this)">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="removeFun(this)">Delete</button>
          </div>
        </div>
      </div>
    `;
  });
  blogContainer.innerHTML = result;
}

function onPostCreate(eve){
    eve.preventDefault();

    let newObj = {
        title: title.value,
        body:description.value,
        userId:userId.value
    }
    let xhr = new XMLHttpRequest();
    let PostURL = `${baseURL}/posts`;
    xhr.open('POST',PostURL);
    xhr.send(JSON.stringify(newObj));

    xhr.onload = function() {
        if(xhr.status>=200 && xhr.status<=299){
            let response = JSON.parse(xhr.response);
            let div = document.createElement('div');
            div.className = "col-md-4";
            div.id = response.id;
            div.innerHTML= ` 
            <div class="card h-100">
          <div class="card-header">
            <h2 class="h5 mb-0">${newObj.title}</h2>
          </div>
          <div class="card-body">
            <p>${newObj.body}</p>
          </div>
          <div class="card-footer d-flex justify-content-between">
            <button class="btn btn-primary btn-sm" onclick="onEdit(this)">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="removeFun(this)">Delete</button>
          </div>
        </div>
            
            `
            blogContainer.prepend(div);
            postForm.reset();
        }else{
            cl("something went wrong")
        }
        xhr.onerror = function(){
            cl("network error")
        }
    };
    

}
postForm.addEventListener('submit',onPostCreate);

function removeFun(ele){
    let removeId = ele.closest('.col-md-4').id;
    let removeUrl = `${baseURL}/posts/${removeId}`;

    let xhr = new XMLHttpRequest();
    xhr.open('DELETE',removeUrl);
    xhr.send();

    xhr.onload = function (){
        if(xhr.status>=200 && xhr.status<=299){
            ele.closest('.col-md-4').remove();
        }else{
            cl("something went wrong")
        }
    };
    xhr.onerror = function (){
        cl("network error");
    };
}
function onEdit(eve){
  let editId = eve.closest('.col-md-4').id;
  localStorage.setItem('editId',editId);

  let editUrl =`${baseURL}/posts/${editId}`
  let xhr = new XMLHttpRequest();
  xhr.open('GET',editUrl);
  xhr.send()


  xhr.onload = function () {
    if(xhr.status>=200 && xhr.status<=299){
      let editObj = JSON.parse(xhr.response);
      title.value = editObj.title;
      description.value= editObj.body;
      userId.value = editObj.userId
      addBtn.classList.add('d-none');
      updateBtn.classList.remove('d-none');
    }else{
      cl('something went wrong')
    }
  };
  xhr.onerror = function () {
    cl('network error')
  };
}

function onupdate(eve){
  eve.preventDefault();
  let updateId = localStorage.getItem('editId');

  let updateObj = {
    
        title: title.value,
        body:description.value,
        userId:userId.value

  }

  let updateUrl = `${baseURL}/posts/${updateId}`;
  let xhr = new XMLHttpRequest();
  xhr.open('PUT',updateUrl);
  xhr.send(JSON.stringify(updateObj));

  xhr.onload = function (){
    if(xhr.status>=200 && xhr.status<=299){
      let div = document.getElementById(updateId);
      let h2 = div.querySelector('.card-header h2');
      let  p =  div.querySelector('.card-body  p ');
      h2.innerText = updateObj.title;
      p.innerText = updateObj.body;
       addBtn.classList.remove("d-none");
      updateBtn.classList.add("d-none");

      // postForm.reset();
      localStorage.removeItem('editId');
    }else{
      cl("something went wrong")
    }
  };
  xhr.onerror = function (){
    cl('network Error')
  };

}
updateBtn.addEventListener('click', onupdate);