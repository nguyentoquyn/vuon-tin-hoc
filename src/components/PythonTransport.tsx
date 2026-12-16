type Props = {
  cursor:number; last:number; pins:number[]; unit:"bước"|"lượt";
  running:boolean; paused?:boolean; replay:boolean;
  play?:()=>void; back?:()=>void; forward?:()=>void; submit?:boolean;
  seek:(n:number)=>void; speed:number; pace:(v:number)=>void;
};

export function PythonTransport({cursor,last,pins,unit,running,paused,replay,play,back,forward,submit,seek,speed,pace}:Props){
  const playLabel=running?"Tạm dừng":replay?"Chạy lại":paused?"Chạy tiếp":"Chạy tự động";
  const pct=last?cursor*100/last:0;
  const value=cursor?(unit==="bước"?"Bước ":"Lượt ")+cursor+" trên "+last:"Ban đầu";
  return <div className="py-deck" role="group" aria-label="Điều khiển Python" data-running={running}>
    <div className="py-switches">
      <button type="button" className="py-start" disabled={!play} aria-label={playLabel} title={playLabel} onClick={play}>
        <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" opacity=".2" strokeWidth="3"/>
          <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="3" pathLength="100" strokeDasharray={pct+" 100"} strokeLinecap="round" transform="rotate(-90 24 24)"/>
          <path fill="currentColor" d={running?"M16 15h6v18h-6zm10 0h6v18h-6z":replay?"M24 13a11 11 0 1 1-11 11h4a7 7 0 1 0 7-7v5l-8-7 8-7z":"M19 14Q17 13 17 16V32Q17 35 20 34L34 26Q37 24 34 22Z"}/>
        </svg>
      </button>
      {[false,true].map(next=>{
        const label=next?"Chạy một bước":"Lùi một bước";
        return <button key={label} type={next&&submit?"submit":"button"} className={next?"python-key-run":"py-back"}
          disabled={next?!forward&&!submit:!back} aria-label={label} title={label} onClick={next?forward:back}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path transform={next?undefined:"translate(24 0) scale(-1 1)"} d="m6 5 8 7-8 7M19 5v14"/>
          </svg>
        </button>
      })}
      <select aria-label="Tốc độ" value={speed} onChange={e=>pace(+e.target.value)}>
        {[.5,1,1.5,2].map(s=><option key={s} value={s}>{s}×</option>)}
      </select>
    </div>
    <label className="python-seek">
      <span className="py-rail">
        <span className="py-steps" aria-hidden="true">
          <span style={{transform:"scaleX("+(pct/100)+")"}}/>
          {pins.map(pin=><i key={pin} style={{left:(100*pin/(last||1))+"%"}}/>)}
        </span>
        <input type="range" min={0} max={last} value={cursor} disabled={!last} aria-label={"Tua theo "+unit} aria-valuetext={value} onChange={e=>seek(e.currentTarget.valueAsNumber)}/>
      </span>
      <span aria-hidden="true" className="py-count" style={{minWidth:(String(last).length*2+1)+"ch"}}>{cursor}/{last}</span>
    </label>
  </div>;
}
