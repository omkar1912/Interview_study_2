import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from './components/Button.jsx';

function App() {
  const [customer, setCustomer] = useState([]);
  const [sucessMessage, setSucessMessage] = useState('');
  const [FailedMessage, setFailedMessage] = useState('');
  const [subscriptionMessage, setSubscriptionMessage] = useState('');

  const PaymentWebhookHeaders = {
        'Content-Type': 'application/json',
        'stripe-signature' :`${import.meta.env.VITE_PAYMENT_WEBHOOK_API_KEY}`
      }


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

  const handleSuccessWebhook = async () => {
    try {
      const payload = {
        'event_details': {
          'type': 'payment_intent.succeeded',
          'order': {
            'order_id': 'test_order_123'
          }
        }
      }

      const response = await fetch(`${import.meta.env.VITE_BACKEND_WEBHOOK_URL}/webhook/payment`, {
        method: 'POST',
        headers: PaymentWebhookHeaders,
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      setSucessMessage(data?.message);
    }
    catch (error) {
      console.log('Error handling success webhook: ', error);
    }
  }

  const handleFailedWebhook = async () => {
    try {
      const payload = {
        'event_details': {
          'type': 'payment_intent.payment_failed',
          'order': {
            'order_id': 'test_order_123'
          }
        }
      }

      const response = await fetch(`${import.meta.env.VITE_BACKEND_WEBHOOK_URL}/webhook/payment`, {
        method: 'POST',
        headers: PaymentWebhookHeaders,
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      setFailedMessage(data?.message);
    }
    catch (error) {
      console.log('Error handling failed webhook: ', error);
    }
  }

  const handleSubscriptionWebhook = async () => {
    try {
      const payload = {
        'event_details': {
          'type': 'customer.subscription.updated',
          'subcription': {
            'subscription': 'test_order_123'
          }
        }
      }

      const response = await fetch(`${import.meta.env.VITE_BACKEND_WEBHOOK_URL}/webhook/payment`, {
        method: 'POST',
        headers: PaymentWebhookHeaders,
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      setSubscriptionMessage(data?.message);
    }
    catch (error) {
      console.log('Error handling subscription webhook: ', error);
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

      <hr></hr>

      <h2>Webhook Testing</h2>
      <div className="WebhookTesting">
        <div className="Webhook-button-1">
          <Button text="Test Success Webhook" onClick={handleSuccessWebhook} />
          <span className="success-webhook-message">{sucessMessage }</span>
        </div>

        <div className="Webhook-button-2">
          <Button text="Test Success Webhook" onClick={handleFailedWebhook} />
          <span className="failure-webhook-message">{FailedMessage }</span>
        </div>

        <div className="Webhook-button-3">
          <Button text="Test Success Webhook" onClick={handleSubscriptionWebhook} />
          <span className="subscription-webhook-message">{subscriptionMessage }</span>
        </div>
      </div>
    </div>
  )
}

export default App
