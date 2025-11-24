"use client";
import { CoverType } from "@/model/cover.model";
import getBookCover from "@/services/bookcover.services";
import React, { useEffect } from "react";

const colorPicker = [
  { name: "b-color-1", color: "#bf9999" },
  { name: "b-color-2", color: "#e1656b" },
  { name: "b-color-3", color: "#d8b0f9" },
  { name: "b-color-4", color: "#304b00" },
  { name: "b-color-5", color: "#a6c7a8" },
  { name: "b-color-6", color: "#7ca6d0" },
  { name: "b-color-7", color: "#1d2044" },
];

const BookCover = () => {
  const [changeColor, setChangeColor] = React.useState(colorPicker[0].name);
  const [coverData, setCoverData] = React.useState<CoverType[]>([]);
  const [coverColor, setCoverColor] = React.useState<string | null>(
    colorPicker[0].color
  );
  const onChangeRadioColor = (color: { name: string; color: string }) => {
    setChangeColor(color?.name);
    const selectColor = colorPicker.reduce((acc, item) => {
      if (item.name === color.name) {
        item.color = color.color;
        acc = item.color;
      }
      return acc;
    }, "");
    setCoverColor(selectColor);
  };

  useEffect(() => {
    const fetchBookCover = async () => {
      const data = await getBookCover();
      setCoverData(data);
    };
    fetchBookCover();
  }, []);

  const onSubmitColor = async (id) => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const response = await fetch(`${baseUrl}/api/book-cover/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        coverColor,
        frontTextHeading: "Ram Kumar",
        frontSubHeading: "Your journey from bump to birthday",
        spineText: "RamKumar - YOUR JOURNEY FROM BUMP TO BIRTHDAY",
        textColor: "#fff",
      }),
    });
    const data = await response.json();
    console.log(data);
  };

  return (
    <div className="container">
      <form className="row mb-5">
        <div className="col-md-6 mt-3">
          <div className="b-cover-img-cont">
            {coverData.map((cover: CoverType) => {
              const coverColorName = colorPicker.reduce((acc, item) => {
                if (item.color === cover.coverColor) {
                  item.color = cover.coverColor;
                  acc = item.name;
                }
                return acc;
              }, "");
              return (
                <div className={"b-cover-img-map"} key={cover._id}>
                  <div className={`b-cover-side ${coverColorName}`}>
                    {cover.spineText}
                  </div>
                  <div className={`b-cover-front ${coverColorName}`}>
                    <h6>Welcome to the world</h6>
                    <h2>{cover.frontTextHeading}</h2>
                    <h5>{cover.frontSubHeading}</h5>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="col-md-6 mt-3">
          <div className="mb-3">
            <label className="h4 form-label text-uppercase-none d-block mb-3">
              Linen book colour<span className="asterisk">*</span>
            </label>
            <div className="color-radio-gp">
              {colorPicker.map(
                (color: { name: string; color: string }, index) => (
                  <div className={`color-radio ${color.name}`} key={index}>
                    <input
                      type="radio"
                      id={`${color.name}`}
                      name="coverColor"
                      value={changeColor}
                      onChange={() => onChangeRadioColor(color)}
                      checked={changeColor === color.name}
                    />
                    <label
                      htmlFor={`${color.name}`}
                      className={`color-label ${color.name}`}
                      title="Natural Beige"
                    ></label>
                  </div>
                )
              )}
            </div>
          </div>
          <div className="mb-4">
            <label className="h4 form-label text-uppercase-none">
              Baby s first name and surname<span className="asterisk">*</span>
            </label>
            {/* <div className="input-with-icon">
              <span className="input-icon">
                <img src="/static/media/user-icon.4837e7d890b48109d57b347e4d86e566.svg" />
              </span>
              <input
                type="text"
                className="htmlForm-control"
                name="name"
                placeholder="Baby's first name and surname"
                maxLength={15}
                value="Shyam"
              />
            </div> */}
          </div>
          <div className="mb-4">
            <label className="h4 form-label text-uppercase-none">
              Baby s date of birth<span className="asterisk">*</span>
            </label>
            {/* <div className="time-input-wrapper">
              <input
                type="date"
                className="htmlForm-control"
                name="dob"
                placeholder="dd-mm-yyyy"
                autoComplete={"off"}
                value="2025-04-01"
              />
              <button type="button" className="input-img-rt">
                <img
                  src="/static/media/calendar-icon.a93db7e039531947474f342042e45e8f.svg"
                  alt="calendar"
                />
              </button>
            </div> */}
          </div>
          <div className="mb-4">
            <label className="h4 form-label text-uppercase-none">
              Text htmlFor spine<span className="asterisk">*</span>
            </label>
            {/* <div className="">
              <input
                type="text"
                className="htmlForm-control"
                name="spineText"
                placeholder="SHYAM - YOUR JOURNEY FROM BUMP TO BIRTHDAY"
                maxLength={70}
                value="Shyam"
              />
            </div> */}
          </div>
          <div className="text-end">
            <button
              type="submit"
              className="btn btn-primary"
              onClick={() => onSubmitColor()}
            >
              Save
            </button>
            <button type="button" className="btn btn-secondary ms-2">
              Undo
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default BookCover;
