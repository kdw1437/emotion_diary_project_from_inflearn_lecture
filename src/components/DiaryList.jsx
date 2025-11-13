import "./DiaryList.css"
import Button from "./Button"
import DiaryItem from "./DiaryItem"
import Diary from "../pages/Diary"


const DiaryList = ({data})=>{
    //className은 해당 css파일을 해당 render시에 사용하겠다는 의미
    //대문자 tag는 component, 소문자 tag는 html 기본 제공
    return <div className="DiaryList">
        <div className="menu_bar">
            <select>
                <option value={"latest"}>최신순</option>
                <option value={"oldest"}>오래된 순</option>
            </select>
            <Button text={"새 일기 쓰기"} type={"POSITIVE"} />
        </div>
        <div className="list_wrapper">
            {data.map((item)=><DiaryItem key={item.id} {...item}/>)}
        </div>
    </div>
}

export default DiaryList