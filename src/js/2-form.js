const form = document.querySelector('.feedback-form');
const email = document.querySelector('.form-input');
const message = document.querySelector('.form-text');
const submitBtn = document.querySelector('.form-btn');

const formData = {
  email: '',
  message: '',
};

if (localStorage.getItem('feedback-form-state') != null) {
  const storageEmail = JSON.parse(
    localStorage.getItem('feedback-form-state')
  ).email;
  const storageMessage = JSON.parse(
    localStorage.getItem('feedback-form-state')
  ).message;
  email.value = storageEmail;
  message.value = storageMessage;

  formData.email = storageEmail;
  formData.message = storageMessage;
}

form.addEventListener('input', e => {
  let et = e.target;
  if (et.name == 'email') {
    formData.email = et.value.trim();
  }
  if (et.name == 'message') {
    formData.message = et.value.trim();
  }
  localStorage.setItem('feedback-form-state', JSON.stringify(formData));
});

form.addEventListener('submit', e => {
  e.preventDefault();
  let status = false;
  const data = new FormData(e.target);

  if (data.get('email') == '' || data.get('message') == '') {
    alert('Fill please all fields');
  } else {
    status = true;
  }
  if (status == true) {
    console.log(formData);
    form.reset();
    localStorage.removeItem('feedback-form-state');
    formData.email = '';
    formData.message = '';
  }
});
