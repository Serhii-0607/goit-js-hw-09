const form = document.querySelector('.feedback-form');
const email = document.querySelector('.form-input');
const message = document.querySelector('.form-text');
const submitBtn = document.querySelector('.form-btn');

const formState = {
  email: '',
  message: '',
};

if (localStorage.key('feedback-form-state') != null) {
  getDataFormStorage();
}

const getDataFormStorage = () => {
  const storageEmail = JSON.parse(
    localStorage.getItem('feedback-form-state')
  ).email;
  const storageMessage = JSON.parse(
    localStorage.getItem('feedback-form-state')
  ).message;
  email.value = storageEmail;
  message.value = storageMessage;

  formState.email = storageEmail;
  formState.message = storageMessage;
};

form.addEventListener('input', e => {
  let et = e.target;
  if (et.name == 'email') {
    formState.email = et.value.trim();
  }
  if (et.name == 'message') {
    formState.message = et.value.trim();
  }
  localStorage.setItem('feedback-form-state', JSON.stringify(formState));
});

form.addEventListener('submit', e => {
  e.preventDefault();
  let status = false;
  const formData = new FormData(e.target);

  if (formData.get('email') == '' || formData.get('message') == '') {
    alert('Fill please all fields');
  } else {
    status = true;
  }
  if (status == true) {
    console.log(formState);
    form.reset();
    localStorage.removeItem('feedback-form-state');
    formState.email = '';
    formState.message = '';
  }
});
