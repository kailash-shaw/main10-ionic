import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component( {
  selector: 'app-track-assignment',
  templateUrl: './track-assignment.page.html',
  styleUrls: ['./track-assignment.page.scss'],
} )
export class TrackAssignmentPage implements OnInit {
  serviceCode: any;
  constructor(
    private router: Router,
    public route: ActivatedRoute,
  ) { }
  ngOnInit() {
  }


  async updateOpt( e ) {

    this.serviceCode=e.target.value;

    console.log( this.serviceCode );
  }


  async onSubmit() {
    console.log( 'submit value', this.serviceCode, );

    if ( !this.serviceCode ) {
      alert( 'Please enter the assignment code.' );
      return;
    }
    return this.router.navigate( [`/assignment-status/${this.serviceCode}`] );

  }
}
