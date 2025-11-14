import {useState, useContext} from "react"
import { DiaryStateContext} from "../App"

import Header from "../components/Header"
import Button from "../components/Button"
import DiaryList from "../components/DiaryList"
import usePageTitle from "../hooks/usePageTitle"

//pivotDate는 state. 초기 상태가 현재 일자로 세팅됨. 그리고 setter 프로퍼티 설정됨.
//getMonthlyData 함수는 두개의 패러미터를 받음. pivotDate state와 data
//함수내 지역변수에서 pivotDate를 바탕으로, beginTime, endTime 설정
//data(array임) 중에서, data가 만들어진 시간이 beginTime 이후이고, endTime 이전인 경우의 data만 return한다.
const getMonthlyData = (pivotDate, data) => {

    const beginTime = new Date(pivotDate.getFullYear(), pivotDate.getMonth(), 1, 0, 0, 0).getTime()

    const endTime = new Date(
        pivotDate.getFullYear(),
        pivotDate.getMonth() + 1,
        0, //2월의 마지막 날짜로 설정이 됨.
        23,
        59,
        59
    ).getTime()
    
    return data.filter((item)=> beginTime <= item.createdDate && item.createdDate <= endTime)
} 

const Home = ()=>{
    usePageTitle("감정 일기장")
    const data = useContext(DiaryStateContext);

    //Home 함수에서 pivotDate state와  setter 설정 (pivotDate의 초기값은 현재 날짜)
    const [pivotDate, setPivotDate] = useState(new Date())

    const monthlyData = getMonthlyData(pivotDate, data);
    console.log(monthlyData);

    //onIncreaseMonth 함수. setPivotDate 호출. setter호출. pivotDate가 참조하는 값 변경. 한달 후
    const onIncreaseMonth = ()=>{
        setPivotDate(
            new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1)
        )
    }

    //onDecreaseMonth 함수. setPivotDate 호출. setter 호출. pivotDate가 참조하는 값 변경. 한달 전
    const onDecreaseMonth = ()=>{
        setPivotDate(
            new Date(pivotDate.getFullYear(), pivotDate.getMonth() - 1)
        )
    }
    
    //Header 컴포넌트의 변수가 3개. title, leftChild, rightChild
    //해당 component가 rendering 하는 값
    //Header 컴포넌트의 변수 3개 받아서 처리. Header 컴포넌트 렌더링됨.
    //leftChild 렌더링된 버튼 누르면, onDecreaseMonth 메소드 호출
    //rightChild 렌더링된 버튼 누르면, onIncreaseMonth 메소드 호출
    return <div>
        <Header title={`${pivotDate.getFullYear()}년 ${pivotDate.getMonth() + 1}월`}
        leftChild={<Button onClick={onDecreaseMonth} text={"<"}/>}
        rightChild={<Button onClick={onIncreaseMonth} text={">"}/>}
        ></Header>
        <DiaryList data={monthlyData}/>
    </div>
}

export default Home