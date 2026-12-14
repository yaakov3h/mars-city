interface Interior {setMode(view:string):void;toggle(id:string):void;labels:Record<string,string>;joystick(x:number,y:number):void;setWater(v:boolean):void;state():{pose:number[];mode:string};clean():void;clear():void}
export function startInterior(host:HTMLElement,onDoorChange:(id:string,open:boolean)=>void):Interior;
