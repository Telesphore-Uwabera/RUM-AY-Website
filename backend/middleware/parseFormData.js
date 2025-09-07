// Middleware to parse nested FormData objects
export const parseFormData = (req, res, next) => {
  if (req.body && typeof req.body === 'object') {
    // Parse nested objects from FormData
    const parsedBody = { ...req.body };
    
    // Parse location object
    if (req.body['location[name]'] || req.body['location[address]'] || req.body['location[city]']) {
      parsedBody.location = {
        name: req.body['location[name]'] || '',
        address: req.body['location[address]'] || '',
        city: req.body['location[city]'] || ''
      };
    }
    
    // Parse organizer object
    if (req.body['organizer[name]'] || req.body['organizer[email]'] || req.body['organizer[phone]']) {
      parsedBody.organizer = {
        name: req.body['organizer[name]'] || '',
        email: req.body['organizer[email]'] || '',
        phone: req.body['organizer[phone]'] || ''
      };
    }
    
    // Parse registrationFee object
    if (req.body['registrationFee[amount]'] || req.body['registrationFee[currency]']) {
      parsedBody.registrationFee = {
        amount: parseFloat(req.body['registrationFee[amount]']) || 0,
        currency: req.body['registrationFee[currency]'] || 'RWF'
      };
    }
    
    // Parse scripture object for devotions
    if (req.body['scripture[reference]'] || req.body['scripture[text]'] || req.body['scripture[version]']) {
      parsedBody.scripture = {
        reference: req.body['scripture[reference]'] || '',
        text: req.body['scripture[text]'] || '',
        version: req.body['scripture[version]'] || ''
      };
    }
    
    // Parse author object for devotions
    if (req.body['author[name]'] || req.body['author[title]'] || req.body['author[bio]']) {
      parsedBody.author = {
        name: req.body['author[name]'] || '',
        title: req.body['author[title]'] || '',
        bio: req.body['author[bio]'] || ''
      };
    }
    
    req.body = parsedBody;
  }
  
  next();
};
