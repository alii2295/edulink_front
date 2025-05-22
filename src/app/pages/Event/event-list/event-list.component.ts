// import { Component, OnInit } from '@angular/core';
// import { MyEvent } from '../../../models/event.model';
// import { EventService } from '../event.service';

// @Component({
//   selector: 'app-event-list',
//   templateUrl: './event-list.component.html',
// })
// export class EventListComponent implements OnInit {
//   events: MyEvent[] = [];
// showForm = false;

//   newEvent: Event = {
//     title: '',
//     description: '',
//     date: '',
//     location: ''
//   };

//   constructor(private eventService: EventService) {}

//   ngOnInit(): void {
//     this.loadEvents();
//   }

//   toggleForm(): void {
//     this.showForm = !this.showForm;
//   }

//   loadEvents(): void {
//     this.eventService.getEvents().subscribe((data) => {
//       this.events = data;
//     });
//   }

//   createEvent(): void {
//     this.eventService.createEvent(this.newEvent).subscribe(() => {
//       this.loadEvents();
//       this.newEvent = { title: '', description: '', date: '', location: '' };
//       this.showForm = false;
//     });
//   }
// }