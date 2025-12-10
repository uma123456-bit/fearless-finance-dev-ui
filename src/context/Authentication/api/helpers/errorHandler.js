export function errorHandler(err) {
  let error = err;

  if (err.response && err.response.data.hasOwnProperty("errors")) {
    {
      error = err.response.data.errors;
      error.full_messages ? (error = error.full_messages[0]) : (error = error[0]);
    }
  } else if (!err.hasOwnProperty("message")) error = err.toJSON();

  return new Error(error);
}
