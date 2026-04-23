const productImages = {
  man1: require('../Assests/man1.png'),
  man2: require('../Assests/man2.png'),
  man3: require('../Assests/man3.png'),
  man4: require('../Assests/man4.png'),
  man5: require('../Assests/man5.png'),
  man6: require('../Assests/man6.png'),
  man7: require('../Assests/man7.png'),
  man8: require('../Assests/man8.png'),
};

export const resolveProductImage = item => {
  if (item?.imageKey && productImages[item.imageKey]) {
    return productImages[item.imageKey];
  }

  if (item?.image) {
    return {uri: item.image};
  }

  return productImages.man1;
};

export default productImages;
