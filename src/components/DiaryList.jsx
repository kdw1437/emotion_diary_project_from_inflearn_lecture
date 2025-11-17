import "./DiaryList.css"
import Button from "./Button"
import DiaryItem from "./DiaryItem"
import Diary from "../pages/Diary"
import { useNavigate } from "react-router-dom"
import {useState} from "react"


const DiaryList = ({data})=>{

    const nav = useNavigate();
    
    //sortType 변수, setter 설정 (property 설정)
    const [sortType, setSortType] = useState("latest")


    //onChangeSortType 함수 선언. setSortType setter 호출. state 변경. state sortType이 e.target.value값 참조하도록 함
    const onChangeSortType = (e)=>{
        setSortType(e.target.value)
    }

    //diarylist함수 내에 정의된 함수. 파라미터로 받아온 data를 creatdDate 프로퍼티에 맞춰서 정렬해서 정렬된 array를 return한다.
    const getSortedDate = () => { //처음 파라미터로 들어온 data가 인스턴스 참조변수와 같이 처리된다.
        return data.toSorted((a,b)=>{
            if(sortType === "oldest") {
                return Number(a.createdDate) - Number(b.createdDate)
            } else {
                return Number(b.createdDate) - Number(a.createdDate)
            }
        })
    }
    //getSortedData의 return된 sort된 data를 sortedData 참조변수로 참조한다.
    const sortedData = getSortedDate();

    //className은 해당 css파일을 해당 render시에 사용하겠다는 의미
    //대문자 tag는 component, 소문자 tag는 html 기본 제공
    return <div className="DiaryList">
        <div className="menu_bar">
            <select onChange={onChangeSortType}>
                <option value={"latest"}>최신순</option>
                <option value={"oldest"}>오래된 순</option>
            </select>
            <Button onClick={()=>nav(`/new`)}text={"새 일기 쓰기"} type={"POSITIVE"} />
        </div>
        <div className="list_wrapper">
            {sortedData.map((item)=><DiaryItem key={item.id} {...item}/>)}
        </div>
    </div>
}
//DiaryItem component 호출. ...item은 item객체와 DiaryItem의 prop 구조가 동일할 시, 고대로 넣어줌.
//item.id로 해당하는 DiaryItem 컴포넌트 리턴함. 고로 sortedData에 해당하는 DiaryItem이 return되서
//렌더링 된다.
export default DiaryList