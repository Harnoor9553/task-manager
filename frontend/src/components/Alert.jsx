// Reusable alert banner. type: 'error' | 'success'
const Alert = ({ type = 'error', message }) => {
  if (!message) return null;

  return <div className={`alert alert-${type}`}>{message}</div>;
};

export default Alert;