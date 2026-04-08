import Types "../types/videojob";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type VideoJob = Types.VideoJob;
  public type VideoJobInternal = Types.VideoJobInternal;
  public type VideoStatus = Types.VideoStatus;
  public type JobId = Types.JobId;

  /// Create a new internal job record
  public func newJob(
    id : JobId,
    prompt : Text,
    style : Text,
    aspect_ratio : Text,
    duration : Text,
  ) : VideoJobInternal {
    {
      id;
      prompt;
      style;
      aspect_ratio;
      duration;
      var status = #queued;
      created_at = Time.now();
      var completed_at = null;
      var video_url = null;
      var thumbnail_url = null;
      var error_message = null;
    };
  };

  /// Convert internal mutable record to shared public record
  public func toPublic(self : VideoJobInternal) : VideoJob {
    {
      id = self.id;
      prompt = self.prompt;
      style = self.style;
      aspect_ratio = self.aspect_ratio;
      duration = self.duration;
      status = self.status;
      created_at = self.created_at;
      completed_at = self.completed_at;
      video_url = self.video_url;
      thumbnail_url = self.thumbnail_url;
      error_message = self.error_message;
    };
  };

  /// Find a job by id in the list
  public func findById(jobs : List.List<VideoJobInternal>, id : JobId) : ?VideoJobInternal {
    jobs.find(func(j) { j.id == id });
  };

  /// Update status (and optional video_url / error_message) on a job in place
  public func updateStatus(
    self : VideoJobInternal,
    newStatus : VideoStatus,
    videoUrl : ?Text,
    errorMessage : ?Text,
  ) {
    self.status := newStatus;
    switch (videoUrl) {
      case (?url) { self.video_url := ?url };
      case null {};
    };
    switch (errorMessage) {
      case (?msg) { self.error_message := ?msg };
      case null {};
    };
    switch (newStatus) {
      case (#completed or #failed) {
        self.completed_at := ?Time.now();
      };
      case _ {};
    };
  };

  /// List all jobs as public records, most recent first
  public func listAll(jobs : List.List<VideoJobInternal>) : [VideoJob] {
    let arr = jobs.map<VideoJobInternal, VideoJob>(func(j) { toPublic(j) }).toArray();
    arr.reverse();
  };
};
