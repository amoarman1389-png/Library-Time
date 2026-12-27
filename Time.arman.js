class Time{
  constructor(d){
    if(!d)throw new Error('Time NOT DATA');
    //
    this.m = d.minute ?? 0;
    this.s = d.second ?? 0;
    this.ty = d.type ?? '-';
    this.oT = d.onTick;
    //
    this.tr = 0;
    this.tl = 0;
    this.totalS = this.m * 60 + this.s;
    this.tId = null;
    //
    if(this.ty === '-')this.tl = this.totalS;
    if(this.ty === '+')this.tr = this.totalS;
    //
  }
  
  #fortam(second = this.tl){
    let m = Math.floor(second / 60);
    let s = second % 60;
    return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  }
  
  start(){
    if(this.oT)this.oT(this.#fortam());
    this.tId = setInterval(()=>this.#step(),1000);
  }
  
  #step(){
    if(this.ty === '-'){
      this.tl--;
      if(this.oT)this.oT(this.#fortam());
      if(this.tl <= 0){
        this.tl = 0;
        clearInterval(this.tId);
        this.tId = null;
      }
    }
    if(this.ty === '+'){
      this.tl++;
      if(this.oT)this.oT(this.#fortam());
      if(this.tr <= this.tl){
        clearInterval(this.tId);
        this.tId = null;
      }
    }
  }
}