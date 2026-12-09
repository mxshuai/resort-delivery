// @ts-check

// Use JSDoc annotations for type safety
/**
* @typedef {import("../generated/api").RunInput} RunInput
* @typedef {import("../generated/api").FunctionRunResult} FunctionRunResult
* @typedef {import("../generated/api").Operation} Operation
*/

// The configured entrypoint for the 'purchase.delivery-customization.run' extension target
/**
* @param {RunInput} input
* @returns {FunctionRunResult}
*/

export function run(input) {

    // The message to be added to the delivery option
  const SPECIFIED_ORDER = ['express', 'Standard'];
  const deliveryOptions = input.cart.deliveryGroups.flatMap(
    (group) => group.deliveryOptions
  );
  // 按照指定顺序排序
  const sortedOptions = deliveryOptions.sort((a, b) => {
    const normalize = (str) => str.trim().toLowerCase();
    const normalizedTitleA = normalize(a.title);
  const normalizedTitleB = normalize(b.title);

      // 获取排序索引
  const indexA = SPECIFIED_ORDER.findIndex((item) => normalize(item) === normalizedTitleA);
  const indexB = SPECIFIED_ORDER.findIndex((item) => normalize(item) === normalizedTitleB);

    // 如果选项在指定顺序中，按顺序排序
    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB;
    }

    // 如果选项不在指定顺序中，放在最后
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;

    return 0;
  });

 let sortedArr = sortedOptions.map((option, index) => ({
  move: {
    deliveryOptionHandle: option.handle,  
    index: index + 1
  }
}));
  let toRename = input.cart.deliveryGroups
    // Filter for delivery groups with a shipping address containing the affected state or province
  
    // Collect the delivery options from these groups
    .flatMap(group => group.deliveryOptions)
    // Construct a rename operation for each, adding the message to the option title
    .map(option => /** @type {Operation} */({
      rename: {
        deliveryOptionHandle: option.handle,
        title: 'option.title ? `${option.title} - ${message}` : message'
      }
    }));

  // The @shopify/shopify_function package applies JSON.stringify() to your function result
  // and writes it to STDOUT
  return {
    operations: sortedArr
  };
};