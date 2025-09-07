// // src/components/SEO.jsx
// import React from 'react';
// import { Helmet } from 'react-helmet';

// const SEO = ({ title, description }) => (
//   <Helmet>
//     <title>{title}</title>
//     <meta name="description" content={description} />
//   </Helmet>
// );

// export default SEO;

import React from 'react';
import { Helmet } from 'react-helmet';

const SEO = ({ title, description }) => {
  return (
    <Helmet>
      <title>{title ? `${title} | Women's Fashion` : "Women's Fashion"}</title>
      <meta
        name="description"
        content={
          description ||
          "Shop the latest Casual, Traditional, and Partywear for women."
        }
      />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta charSet="utf-8" />
    </Helmet>
  );
};

export default SEO;
