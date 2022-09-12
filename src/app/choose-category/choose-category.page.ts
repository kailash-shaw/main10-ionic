import { Component, OnInit } from '@angular/core';
declare let jQuery: any;
@Component({
  selector: 'app-choose-category',
  templateUrl: './choose-category.page.html',
  styleUrls: ['./choose-category.page.scss'],
})
export class ChooseCategoryPage implements OnInit {

  constructor() { }

  ngOnInit() {
    jQuery(document).ready(function(){
    jQuery('.item').click(function(event){
        //remove all pre-existing active classes
        jQuery('.active').removeClass('active');

        //add the active class to the link we clicked
        jQuery(this).addClass('active');
		  event.preventDefault();
    });
});
  }

}
