const loginError = document.getElementById("loginError");
const registerError = document.getElementById("registerError");
const depositError = document.getElementById("depositError");


const account = JSON.parse(localStorage.getItem('account') )|| [];


// username_label...//
const balance_label = document.getElementById('balance')


const username_label = document.getElementById('username_label')

function userInterface(account) {
   username_label.innerHTML = `Welcome, ${account.username}`
   accountBalanceGenerator(account)
   // console.log(account)
}

console.log('i am fucked')
const accountBalanceGenerator = (userAccount) => {
  setTimeout(() => {
     let balance = userAccount.accountHistory.reduce((sum, val) => sum = val, 0)
     userAccount.balance += balance
     balance_label.innerHTML = userAccount.balance
   
  }, 2000);

 
   localStorage.setItem('account', JSON.stringify(account));

}


function deposit() {
   const depositAmount = parseFloat(document.getElementById('depositAmount').value.trim());

   if (!depositAmount) return alert('Please enter an amount');
   if (depositAmount < 100) return alert('Amount must be greater than N100');

   // push
  let sent =  user.accountHistory.push(depositAmount);
  
  localStorage.setItem('account', JSON.stringify(account));

  userInterface(user)
   
   
   
}
function Transfer() {
  const transferAmount = parseFloat(document.getElementById("transferAmount").value.trim());
  const receiverNumber = document.getElementById("reciverAccountNumber").value.trim();

  if (!transferAmount || !receiverNumber) {
   checkError(depositError, 'All fields are required');

  }

  if (transferAmount > user.balance) {
      checkError(depositError, 'Insuffecient Funds!');

  }
  
  const receiver = account.find(acc => acc.phone_number === receiverNumber);
  if (!receiver) {
      checkError(depositError, 'Receiver not found!');

   }
   
   // Deduct from sender, add to receiver
   user.accountHistory.push(-transferAmount);
   receiver.accountHistory.push(transferAmount);
   
   saveAccounts();
   calculateBalance();
   alert(`₦${transferAmount} transferred to ${receiver.username}`);
}


function calculateBalance() {
   if(!user) return

   let total = user.accountHistory.reduce((sum, val) => sum + val, 0);
   console.log(total)


   document.getElementById('balance').textContent = `₦${total}`
}
// calculateBalance()


function toggler() {
   document.getElementById('login_container').classList.toggle('hidden');
   document.getElementById('register_container').classList.toggle('hidden');
}


const error = document.getElementById('error');

// register......//

function register() {
   const username = document.getElementById('username').value.trim();
   const phone_number = document.getElementById('phone_number').value.trim();
   const register_password = document.getElementById('register_password').value.trim();
   const confirm_password = document.getElementById('confirm_password').value.trim();

   const checkPhoneNumber = account.find((exist) => exist.phone_number === phone_number);

   if (!username || !phone_number || !register_password) {
      checkError(registerError, 'All fields are required');
   }
   else if (register_password != confirm_password) {
      checkError(registerError, 'Password do not match');
   }
   else if (phone_number.length < 6) {
      checkError(registerError, 'Provide a valid number');
   }
   else if (checkPhoneNumber) {
      checkError(registerError, 'Phone number already exists');
   }
   else {
      account.push({
         username,
         phone_number,
         register_password,
         date: new Date().toLocaleString(),
         accountHistory: []
      });

      localStorage.setItem('account', JSON.stringify(account));
      alert('🎉 Congratulations, Account successfully registered!');

      document.getElementById('register_container').classList.add('hidden');
      document.getElementById('login_container').classList.remove('hidden');
   }
}

const registerBut = document.getElementById('registerBut');

function checkError(className, errorName) {
   className.classList.remove('hidden');
   className.textContent = errorName;
}

// login...//

let user;

function login() {
   const phone = document.getElementById('account_number').value.trim();
   const password = document.getElementById('login_password').value.trim();
   const spinner = document.getElementById('loginSpinner')
   
   user = account.find(acc => acc.phone_number === phone);
   
   if (!phone || !password) {
      console.log('All fields are required!')
      return checkError(loginError, 'All fields are required!')
      ;
   }

   if(user) {
      spinner.style.display = 'block'
      setTimeout(() => {
         alert(`Welcome back, ${user.username}!`);
         spinner.style.display = 'none'
         console.log(user.username)
         document.getElementById('login_container').classList.add('hidden');
         document.querySelector('.container-fluid').classList.remove('hidden');

         
      }, 2000);
      userInterface(user)
   }else{
      return checkError(loginError, 'No user found!')
      ;
   }
   

calculateBalance()
   document.getElementById('account_number').value.trim()
   document.getElementById('login_password').value.trim()
}

// logout...//

function logout() {
  localStorage.removeItem('account');

  document.querySelector('.container-fluid').classList.add('hidden');

  document.getElementById('login_container').classList.remove('hidden');

  alert('You have successfully logged out.');
}

// localStorage.clear(account)