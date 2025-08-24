import { useFormStatus } from 'react-dom';

export default function Submit() {
  const { pending } = useFormStatus();

  return (
      <button type="submit" disabled={pending} className='button'>
       {pending ? 'Submitting...' : 'Submit Order'} 
      </button>
   
  );
}
