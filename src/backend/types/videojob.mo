import Common "common";

module {
  public type JobId = Common.JobId;
  public type Timestamp = Common.Timestamp;

  public type VideoStatus = {
    #queued;
    #processing;
    #completed;
    #failed;
  };

  // Internal mutable record — stored in canister state
  public type VideoJobInternal = {
    id : JobId;
    prompt : Text;
    style : Text;
    aspect_ratio : Text;
    duration : Text;
    var status : VideoStatus;
    created_at : Timestamp;
    var completed_at : ?Timestamp;
    var video_url : ?Text;
    var thumbnail_url : ?Text;
    var error_message : ?Text;
  };

  // Shared/public record — returned in API responses (no var fields)
  public type VideoJob = {
    id : JobId;
    prompt : Text;
    style : Text;
    aspect_ratio : Text;
    duration : Text;
    status : VideoStatus;
    created_at : Timestamp;
    completed_at : ?Timestamp;
    video_url : ?Text;
    thumbnail_url : ?Text;
    error_message : ?Text;
  };
};
