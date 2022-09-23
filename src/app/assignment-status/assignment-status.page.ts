import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from './../services/api.service';


@Component( {
  selector: 'app-assignment-status',
  templateUrl: './assignment-status.page.html',
  styleUrls: ['./assignment-status.page.scss'],
} )
export class AssignmentStatusPage implements OnInit {
  serviceCode: any;

  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: ''
  };
  showForm=false;
  serviceInfo: any=[];

  url: any='view-service-status';



  constructor(
    private activatedRoute: ActivatedRoute,
    private api: ApiService,
    private router: Router
  ) { }

  async ngOnInit() {
    this.serviceCode=this.activatedRoute.snapshot.paramMap.get( 'code' );

    console.log( 'this.mobile', this.serviceCode );
    await this.getAgentInfo();
  }
  async getAgentInfo() {
    await this.api.postApiData( `${this.url}/${this.serviceCode}`, true ).then( async ( res: any ) => {
      if ( res.success ) {
        this.showForm=true;
        this.serviceInfo=await res.data.service;
      } else {
        this.showForm=false;
        alert( res.data.phone[0] );
        this.serviceInfo=[];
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
          // alert( 'ngOnInit:=>'+JSON.stringify( err ) );
          if ( err.error.data ) {
            alert( err.error.data.service_code[0] );
          }
        }

      } );
  }

}
