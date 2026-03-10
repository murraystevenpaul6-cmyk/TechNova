import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { ContactComponent } from './contact/contact.component';
import { SubscriptionComponent } from './subscription/subscription.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { HomeComponent } from './home/home.component';
import { ServicesComponent } from './services/services.component';
import { AppRoutingModule } from './app-routing.module';
import { SolutionsComponent } from './solutions/solutions.component';
import { FaqComponent } from './faq/faq.component';
import { AiAssistantComponent } from './ai-assistant/ai-assistant.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';

@NgModule({
  declarations: [
    AppComponent,
    ContactComponent,
    SubscriptionComponent,
    CheckoutComponent,
    LoginComponent,
    RegisterComponent,
    HomeComponent,
    ServicesComponent,
    SolutionsComponent,
    FaqComponent,
    AiAssistantComponent,
    AdminDashboardComponent,
  ],
  imports: [BrowserModule, FormsModule, HttpClientModule, AppRoutingModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
