let userBalance = 0; // global balance

// Display user info
function userInterface(account) {
   username_label.innerHTML = `Welcome, ${account.username}`;
   calculateBalance();
}

// Calculate and display balance
function calculateBalance() {
   if(!user) return 0;
   userBalance = user.accountHistory.reduce((sum, val) => sum + val, 0);
   document.getElementById('balance').textContent = `₦${userBalance}`;
   return userBalance;
}

// Deposit
function deposit() {
   if (!user) return alert('You must be logged in first!');
   const depositAmount = parseFloat(document.getElementById('depositAmount').value.trim());

   if (!depositAmount) return checkError(depositError, 'Please enter an amount');
   if (depositAmount < 100) return checkError(depositError, 'Amount must be greater than N100');

   user.accountHistory.push(depositAmount);
   localStorage.setItem('account', JSON.stringify(account));
   calculateBalance();
   alert(`₦${depositAmount} deposited successfully!`);
}

// Transfer
function Transfer() {
   if (!user) return alert('You must be logged in first!');

   const transferAmount = parseFloat(document.getElementById("transferAmount").value.trim());
   const receiverNumber = document.getElementById("reciverAccountNumber").value.trim();

   if (!transferAmount || !receiverNumber) {
      return checkError(depositError, 'All fields are required');
   }

   if (transferAmount > userBalance) {
      return checkError(depositError, 'Insufficient Funds!');
   }

   const receiver = account.find(acc => acc.phone_number === receiverNumber);
   if (!receiver) {
      return checkError(depositError, 'Receiver not found!');
   }

   // Deduct from sender, add to receiver
   user.accountHistory.push(-transferAmount);
   receiver.accountHistory.push(transferAmount);

   localStorage.setItem('account', JSON.stringify(account));
   calculateBalance();
   alert(`₦${transferAmount} transferred to ${receiver.username}`);
}
