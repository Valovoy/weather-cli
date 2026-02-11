const getArgs = (args = []) => {
  const result = {};

  const [executor, file, ...otherArgs] = args;

  otherArgs.forEach((arg, index, array) => {
    if (arg.startsWith("-")) {
      if (!array[index + 1]?.startsWith("-")) {
        result[arg.slice(1)] = array[index + 1] || true;
      } else {
        result[arg.slice(1)] = true;
      }
    }
  });

  return result;
};

export { getArgs };
