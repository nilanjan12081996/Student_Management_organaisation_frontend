const errorHandler = (errorsData) => {
  const errors = {
    message: "Something went wrong. Please try again later.",
  };

  const statusCode = errorsData?.response?.status;
  if (statusCode) {
    errors.status_code = statusCode;
    errors.message =
      errorsData?.response?.data?.message ||
      errorsData?.response?.data?.error ||
      errors.message;

    if (statusCode === 401) {
      sessionStorage.removeItem("organisation_auth");
    } else if (statusCode === 429) {
      errors.message =
        errorsData?.response?.data?.errors || "Too many requests";
    }
  } else if (errorsData?.code === "ERR_NETWORK") {
    errors.message = "API server network error";
  } else if (errorsData?.data?.message) {
    errors.message = errorsData.data.message;
  }

  return errors;
};

export default errorHandler;
