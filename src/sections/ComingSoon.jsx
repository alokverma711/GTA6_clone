import { memo } from 'react';

const ComingSoon = memo(() => {
  return (
    <section className="entrance-message">
      <div className="h-full col-center gap-10">
        <img src="/images/logo.webp" alt="GTA VI" className="entrance-logo" loading="eager" decoding="async" />

        <div className="text-wrapper">
          <h3 className="gradient-title"><br />
          
            Coming <br /> November 19th <br /> 2026
          </h3>
        </div>

        <div className="flex-center gap-10">
          <img src="/images/ps-logo.svg" alt="PlayStation" className="md:w-32 w-20" loading="eager" decoding="async" />
          <img src="/images/x-logo.svg" alt="Xbox" className="md:w-52 w-40" loading="eager" decoding="async" />
        </div>
      </div>
    </section>
  );
});

ComingSoon.displayName = 'ComingSoon';
export default ComingSoon;