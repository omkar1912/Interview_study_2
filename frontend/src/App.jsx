import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from './components/Button.jsx';

function App() {
  const [customer, setCustomer] = useState([]);


  const handleSyncCustomers = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_API_URL}/sync/customers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      console.log('data ', data);
      setCustomer(data?.data?.customer);

      // Swal.fire({
      //   title: 'Success',
      //   text: 'Customers synced successfuly!',
      //   icon: 'success',
      //   confirmButtonText: 'OK'
      // });

      // Swal.close();
    }
    catch (error) {
      console.log('Error syncing customers: ', error);
    }
  }

  return (
    <div className="App">
      <Button text="Sync Customers" onClick={handleSyncCustomers} />

      <div className="customer-list">
        {customer.length > 0 ? (
          <ul>
            {customer.map((cust) => {
              return (
                <li key={cust.referenceId}>{cust.name}</li>
              )
            })}
          </ul>
        ) : (
            <p>Result will be displayed here</p>
        )}
      </div>
    </div>
  )
}

export default App
