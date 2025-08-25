import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PollService} from '../poll.service';
import { Poll} from '../poll.models';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-poll',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './poll.component.html',
  styleUrls: ['./poll.component.css']
})
export class PollComponent implements OnInit {
newPoll:Poll={
  id:0,
  question:"",
  options:[
    {
      optionText:"",voteCount:0
    },
    {
      optionText:"",voteCount:0
    }
  ]
}
    polls:Poll[]=[];

  constructor (private pollService:PollService){
    
  }
  ngOnInit(): void {
      this.loadPolls();
  }

  loadPolls(){
    this.pollService.getPolls().subscribe({
      next:(data)=>{this.polls=data}
      
      ,error:(error)=>{console.error("error fetching polls: ", error)}
    });
  }


  addOption(){
    this.newPoll.options.push({ 
      optionText:"",voteCount:0
    })
  }

  createPoll(){
if(this.newPoll.options[0].optionText && this.newPoll.options[1].optionText && this.newPoll.question){
  this.pollService.creatPoll(this.newPoll).subscribe({
    next:(createdPoll) => {
      this.polls.push(createdPoll);
      this.resetPoll();
    },
    error:(error) =>{
    
      console.error("error creating  polls: ", error)
    }
  })}
  else{
    prompt("Please fill poll correctly")
  }
    
  }
  resetPoll(){
   this. newPoll={
  id:0,
  question:"",
  options:[
    {
      optionText:"",voteCount:0
    },
    {
      optionText:"",voteCount:0
    }
  ]
}

  }
vote(pollId:number, optionIndex:number){
  this.pollService.vote(pollId,optionIndex).subscribe({
    next:()=>{
      const poll=this.polls.find(p => p.id === pollId) 
      if(poll){
        poll.options[optionIndex].voteCount++;
      }
    },
    error:(error)=>{
    console.error("Error voting on a poll: ",error)}
  })
}

  trackByIndex(index:number):number{
    return index;
  }

}
