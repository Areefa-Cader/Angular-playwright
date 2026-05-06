import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit{

username = '';
password ='';
success = false;

  ngOnInit(): void {
    
  }

  login(){
    if(this.username === 'admin' && this.password === '1234' ){
      this.success = true;
    }
  }

}
