const form = document.querySelector('.feedback-form');
const email = document.querySelector('.form-input');
const message = document.querySelector('.form-text');
const submitBtn = document.querySelector('.form-btn');

const formState = {
  email: '',
  message: '',
};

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

if (localStorage.key('FORM') != null) {
  getDataFormStorage();
}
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
  const data = new FormData(e.target);

  if (data.get('email') == '' || data.get('message') == '') {
    alert('Fill please all fields');
  } else {
    status = true;
  }
  if (status == true) {
    console.log(formState);
    form.reset();
    localStorage.clear();
    formState.email = '';
    formState.message = '';
  }
});
