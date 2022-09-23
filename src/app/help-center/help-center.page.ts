import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from './../services/api.service';

@Component( {
  selector: 'app-help-center',
  templateUrl: './help-center.page.html',
  styleUrls: ['./help-center.page.scss'],
} )
export class HelpCenterPage implements OnInit {
  mobile: any;

  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: ''
  };
  showForm=false;
  helpInfo: any=[];

  url: any='help-center';
  type: any=1;

  constructor( private activatedRoute: ActivatedRoute,
    private api: ApiService,
    private router: Router ) { }

  ngOnInit() {
    this.getHelpInfo( this.type );
  }
  async getHelpInfo( type ) {
    this.type=type;
    await this.api.getApiData( `${this.url}/${this.type}`, true ).then( async ( res: any ) => {
      if ( res.success ) {
        this.showForm=true;
        this.helpInfo=await res.data.helps;
      } else {
        this.showForm=false;
        // alert( res.data.phone[0] );
        this.helpInfo=[];
      }


    },
      err => {
        this.showForm=false;
        console.log( 'err', err );
        if ( err.status===401 ) {
          alert( err.error.message );
          this.router.navigate( ['/login'] );
        } else {
          console.log( err.error );
          alert( 'ngOnInit:=>'+JSON.stringify( err ) );
        }

      } );
  }
  async tabClick( type ) {
    this.type=type;
    this.getHelpInfo( this.type );
  }
}
