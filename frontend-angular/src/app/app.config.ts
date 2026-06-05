import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { LucideAngularModule, Film, LayoutDashboard, BarChart3, Tags, Clapperboard, Calendar, Ticket, CreditCard, Download, Plus, Search, Moon, Sun, Bell, ChevronDown, TrendingUp, TrendingDown, ChevronLeft, ChevronRight, Mail, Lock, ArrowRight, UserPlus, Grid, List, Edit, Trash2, Clock, Star, X, Activity, ShoppingBag, RefreshCw, CheckCircle, Users } from 'lucide-angular';
import { authInterceptor } from './auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAnimations(),
    importProvidersFrom(
      LucideAngularModule.pick({
        Film, LayoutDashboard, BarChart3, Tags, Clapperboard, Calendar, Ticket, CreditCard, Download, Plus, Search, Moon, Sun, Bell, ChevronDown, TrendingUp, TrendingDown, ChevronLeft, ChevronRight, Mail, Lock, ArrowRight, UserPlus, Grid, List, Edit, Trash2, Clock, Star, X, Activity, ShoppingBag, RefreshCw, CheckCircle, Users
      })
    )
  ]
};
