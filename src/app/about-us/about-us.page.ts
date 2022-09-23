import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from './../services/api.service';


@Component( {
  selector: 'app-about-us',
  templateUrl: './about-us.page.html',
  styleUrls: ['./about-us.page.scss'],
} )
export class AboutUsPage implements OnInit {
  mobile: any;

  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: ''
  };
  showForm=false;
  aboutUsInfo: any=[];

  url: any='about-us';


  constructor( private activatedRoute: ActivatedRoute,
    private api: ApiService,
    private router: Router ) { }

  ngOnInit() {
    this.getAboutUsInfo();
  }
  async getAboutUsInfo() {
    await this.api.getApiData( `${this.url}`, true ).then( async ( res: any ) => {
      if ( res.success ) {
        this.showForm=true;
        this.aboutUsInfo=await res.data.about;
      } else {
        this.showForm=false;
        // alert( res.data.phone[0] );
        this.aboutUsInfo=[];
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
}
