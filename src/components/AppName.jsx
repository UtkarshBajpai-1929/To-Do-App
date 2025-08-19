export default function AppName(){
    const now = new Date();
    const date = now.toLocaleDateString();
    const time = now.toLocaleTimeString();
    return(
        <div className="main_cont">
        <div className="name-con">
        <h1 id="head">To-Do App</h1>
        &nbsp;
        <p>Date: {date} &nbsp; Time:{time}</p>
        </div>
        </div>

    )
}