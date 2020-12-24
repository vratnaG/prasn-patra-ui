import * as React from 'react';
import { useState, useEffect } from 'react';
import styled, { css } from 'styled-components';

const Frame = styled.div`
  width: 98%;
  border: 1px solid lightgrey;
//   box-shadow: 2px 2px 2px #eee;
`;

const Header = styled.div`
  font-size: 18px;
  font-weight: bold;
  padding: 10px 10px 5px 10px;
  display: flex;
  justify-content: space-between;
  background-color: #f5f6fa;
`;

const Button = styled.div`
  cursor: pointer;
`;

const Body = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
`;

const Day = styled.div`
  width: 14.2%;
  height: 50px;
  display: flex-column;
  align-items: flex-end;
  padding-right:10px:
  justify-content: flex-end;
  cursor: pointer;
  background-image: linear-gradient(
    to right,
    rgb(248, 249, 250),
    rgb(255, 255, 255)
  );

${props =>
        props.isToday &&
        css`
      border: 1px solid #eee;
    `}

${props =>
        props.isSelected &&
        css`
      background-color: #eee;
    `}
`;

export default function CalendarView(props) {
    const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const DAYS_LEAP = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const DAYS_OF_THE_WEEK = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
    const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];


    const today = new Date();
    const [yearList, setYearList] = useState([]);
    const [date, setDate] = useState(today);
    const [day, setDay] = useState(date.getDate());
    const [month, setMonth] = useState(date.getMonth());
    const [year, setYear] = useState(date.getFullYear());
    const [startDay, setStartDay] = useState(getStartDayOfMonth(date));

    useEffect(() => {
        var _yearList = [];
        for (let y = 2020; y <= date.getFullYear(); y++) _yearList.push(y)
        setYearList(_yearList)
        //console.log(props)
        setDay(date.getDate());
        setMonth(date.getMonth());
        setYear(date.getFullYear());
        setStartDay(getStartDayOfMonth(date));
    }, [date]);


    function getStartDayOfMonth(date) {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    }

    function isLeapYear(year) {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    }

    function nextMonth() {
        props.Datevalue(year, month + 1)
        setDate(new Date(year, month + 1, day))
    }
    function prevMonth() {
        props.Datevalue(year, month - 1)
        setDate(new Date(year, month - 1, day))
    }

    const days = isLeapYear(date.getFullYear()) ? DAYS_LEAP : DAYS;
    return (
        <Frame>
            <Header>
                <button className="btn-circle-1" onClick={() => prevMonth()}
                    disabled={year == 2020 && month == 7}
                ><i className="fa fa-chevron-left" /></button>
                <div>
                    {MONTHS[month]}
                </div>
                <button className="btn-circle-1" onClick={() => nextMonth()}
                    disabled={year == today.getFullYear() && month == today.getMonth()}
                ><i className="fa fa-chevron-right" /></button>
                <select onChange={(e) => { props.Datevalue(e.target.value, month), setDate(new Date(e.target.value, month, day)) }} defaultValue={year}>
                    {yearList.map((y) => <option value={y}>{y}</option>)}
                </select>
            </Header>
            <Body>
                {DAYS_OF_THE_WEEK.map(d => (
                    <Day key={d}>
                        <strong>{d}</strong>
                    </Day>
                ))}
                {Array(days[month] + (startDay - 1))
                    .fill(null)
                    .map((_, index) => {
                        const d = index - (startDay - 2);
                        return (
                            <Day
                                key={index}
                                isToday={d === today.getDate()}
                                isSelected={d === day}
                                onClick={() => setDate(new Date(year, month, d))}
                            >   {d > 0 ? <div>{d}</div> : ''}
                                {props.data.map((value) => value.dateDMY == `${d < 10 ? `0${d}` : d}-${month + 1}-${year}` ? <div className="cal-stat-count" onClick={() => {props.protected? props.onSelectDate(new Date(year, month, d)):null }}><div className="h-center-1">{props.protected? <i className="fa fa-eye" />: null}<label>{value.count}</label></div></div> : null)}
                            </Day>
                        );
                    })}
            </Body>
        </Frame>
    );
}
