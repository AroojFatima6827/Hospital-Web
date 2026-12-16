
import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./DateTimeFields.css";

function DateTimeFields({ date, setDate, time, setTime }) {
  return (
    <>
      <div className="w-full min-w-0">
        <DatePicker
          selected={date}
          onChange={(value) => setDate(value)}
          placeholderText="Select Date"
          dateFormat="dd/MM/yyyy"
          minDate={new Date()}
          popperPlacement="bottom-start"
          showPopperArrow={false}
          wrapperClassName="w-full"
          className="p-2 rounded bg-white w-full border border-gray-200 outline-none focus:ring-2 focus:ring-[#2ee6c8]"
        />
      </div>

      <div className="w-full min-w-0">
        <DatePicker
          selected={time}
          onChange={(value) => setTime(value)}
          placeholderText="Select Time"
          showTimeSelect
          showTimeSelectOnly
          timeIntervals={15}
          timeCaption="Available Time"
          dateFormat="h:mm aa"
          popperPlacement="bottom-start"
          showPopperArrow={false}
          wrapperClassName="w-full"
          className="p-2 rounded bg-white w-full border border-gray-200 outline-none focus:ring-2 focus:ring-[#2ee6c8]"
        />
      </div>
    </>
  );
}

export default DateTimeFields;
