import React from "react";

const Dashboard = () => {
  return (
    <div className="pt-4 pb-80">
      <div className="container">
        <h2 className="mb-3">Welcome Siddharth!</h2>
        <h4 className="mb-5">
          Continue personalising your child’s Bump to Birthday book or purchase
          a new one to get started.
        </h4>
        <div className="dashboard-main-item">
          <div className="row">
            <div className="col-md order-2 order-md-1 align-self-center">
              <h2 className="mb-2">Start a new Bump to Birthday book</h2>
              <h4 className="mb-4">
                {`Capture all your baby's special moments from pregnancy to their
                1st birthday.`}
              </h4>
              <div className="mt-4">
                <a className="btn btn-secondary" href="/productDetail">
                  PURCHASE AND GET STARTED
                </a>
              </div>
            </div>
            <div className="col-md-auto order-1 order-md-2 text-center mb-3 mb-md-0">
              <div className="b-cover-img-map b-cover-mini">
                <div className="b-cover-front b-color-6">
                  <h6>WELCOME TO THE WORLD</h6>
                  <h2>BABY’S NAME</h2>
                  <h5>01.04.2025 </h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
