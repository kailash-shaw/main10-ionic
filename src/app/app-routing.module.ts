import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes=[
  {
    path: '',
    redirectTo: 'landing-first',
    pathMatch: 'full'
  },
  // {
  //   path: 'folder/:id',
  //   loadChildren: () => import('./folder/folder.module').then( m => m.FolderPageModule)
  // },
  {
    path: 'profile/:mobile',
    loadChildren: () => import( './profile/profile.module' ).then( m => m.ProfilePageModule )
  },
  // {
  //   path: 'about-us',
  //   loadChildren: () => import( './about-us/about-us.module' ).then( m => m.AboutUsPageModule )
  // },
  {
    path: 'cms/:slug/:title',
    loadChildren: () => import( './about-us/about-us.module' ).then( m => m.AboutUsPageModule )
  },
  {
    path: 'agent-register',
    loadChildren: () => import( './agent-register/agent-register.module' ).then( m => m.AgentRegisterPageModule )
  },
  {
    path: 'assignment-status/:code',
    loadChildren: () => import( './assignment-status/assignment-status.module' ).then( m => m.AssignmentStatusPageModule )
  },
  {
    path: 'category',
    loadChildren: () => import( './category/category.module' ).then( m => m.CategoryPageModule )
  },
  {
    path: 'choose-category',
    loadChildren: () => import( './choose-category/choose-category.module' ).then( m => m.ChooseCategoryPageModule )
  },
  {
    path: 'help-center',
    loadChildren: () => import( './help-center/help-center.module' ).then( m => m.HelpCenterPageModule )
  },
  {
    path: 'landing-first',
    loadChildren: () => import( './landing-first/landing-first.module' ).then( m => m.LandingFirstPageModule )
  },
  {
    path: 'landing-second',
    loadChildren: () => import( './landing-second/landing-second.module' ).then( m => m.LandingSecondPageModule )
  },
  {
    path: 'login-agent',
    loadChildren: () => import( './login-agent/login-agent.module' ).then( m => m.LoginAgentPageModule )
  },
  {
    path: 'payment',
    loadChildren: () => import( './payment/payment.module' ).then( m => m.PaymentPageModule )
  },
  {
    path: 'profile-list',
    loadChildren: () => import( './profile-list/profile-list.module' ).then( m => m.ProfileListPageModule )
  },
  {
    path: 'provider-registration',
    loadChildren: () => import( './provider-registration/provider-registration.module' ).then( m => m.ProviderRegistrationPageModule )
  },
  {
    path: 'thank-you',
    loadChildren: () => import( './thank-you/thank-you.module' ).then( m => m.ThankYouPageModule )
  },
  {
    path: 'thank-you-second',
    loadChildren: () => import( './thank-you-second/thank-you-second.module' ).then( m => m.ThankYouSecondPageModule )
  },
  {
    path: 'track-assignment',
    loadChildren: () => import( './track-assignment/track-assignment.module' ).then( m => m.TrackAssignmentPageModule )
  },
  {
    path: 'user-registration',
    loadChildren: () => import( './user-registration/user-registration.module' ).then( m => m.UserRegistrationPageModule )
  }
];

@NgModule( {
  imports: [
    RouterModule.forRoot( routes, { preloadingStrategy: PreloadAllModules } )
  ],
  exports: [RouterModule]
} )
export class AppRoutingModule { }
