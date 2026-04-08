import Types "../types/videojob";
import VideoJobLib "../lib/videojob";
import List "mo:core/List";
import OutCall "mo:caffeineai-http-outcalls/outcall";

mixin (
  jobs : List.List<Types.VideoJobInternal>,
  nextId : { var value : Nat },
) {
  /// Required transform function for HTTP outcalls
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  /// Create a new video generation job
  public shared func createJob(
    prompt : Text,
    style : Text,
    aspect_ratio : Text,
    duration : Text,
  ) : async Nat {
    let id = nextId.value;
    nextId.value += 1;
    let job = VideoJobLib.newJob(id, prompt, style, aspect_ratio, duration);
    jobs.add(job);
    id;
  };

  /// List all video jobs, most recent first
  public shared query func listJobs() : async [Types.VideoJob] {
    VideoJobLib.listAll(jobs);
  };

  /// Get a single job by id
  public shared query func getJob(id : Nat) : async ?Types.VideoJob {
    switch (VideoJobLib.findById(jobs, id)) {
      case (?job) { ?job.toPublic() };
      case null { null };
    };
  };

  /// Update job status, optionally setting video_url and error_message
  public shared func updateJobStatus(
    id : Nat,
    newStatus : Types.VideoStatus,
    video_url : ?Text,
    error_message : ?Text,
  ) : async () {
    switch (VideoJobLib.findById(jobs, id)) {
      case (?job) {
        job.updateStatus(newStatus, video_url, error_message);
      };
      case null {};
    };
  };

  /// Delete a job by id, returns true if found and deleted
  public shared func deleteJob(id : Nat) : async Bool {
    switch (jobs.findIndex(func(j) { j.id == id })) {
      case (?_) {
        let kept = jobs.filter(func(j) { j.id != id });
        jobs.clear();
        jobs.append(kept);
        true;
      };
      case null { false };
    };
  };

  /// Trigger AI video generation via HTTP outcall for a given job
  public shared func triggerVideoGeneration(id : Nat) : async () {
    let job = switch (VideoJobLib.findById(jobs, id)) {
      case (?j) { j };
      case null { return };
    };

    // Set status to processing
    job.updateStatus(#processing, null, null);

    // Build JSON request body
    let body = "{\"prompt\":\"" # job.prompt # "\",\"style\":\"" # job.style # "\",\"aspect_ratio\":\"" # job.aspect_ratio # "\",\"duration\":\"" # job.duration # "\"}";

    let url = "https://api.videoai.example.com/generate";
    let headers : [OutCall.Header] = [
      { name = "Content-Type"; value = "application/json" },
    ];

    try {
      let responseText = await OutCall.httpPostRequest(url, headers, body, transform);

      // Parse video_url from response: {"video_url":"..."}
      let videoUrl = extractVideoUrl(responseText);
      switch (videoUrl) {
        case (?vUrl) {
          job.updateStatus(#completed, ?vUrl, null);
        };
        case null {
          job.updateStatus(#failed, null, ?"Invalid response: video_url not found");
        };
      };
    } catch (err) {
      let msg = "HTTP outcall failed";
      job.updateStatus(#failed, null, ?msg);
    };
  };

  /// Extract video_url value from a JSON response string
  private func extractVideoUrl(json : Text) : ?Text {
    let marker = "\"video_url\":\"";
    // Find the marker in the JSON text
    let parts = json.split(#text marker);
    var iter = parts;
    // skip the first part (before marker)
    switch (iter.next()) {
      case null { return null };
      case (?_) {};
    };
    // The next part starts with the value, ending at the next '"'
    switch (iter.next()) {
      case null { return null };
      case (?afterKey) {
        let valueParts = afterKey.split(#text "\"");
        switch (valueParts.next()) {
          case (?value) { ?value };
          case null { null };
        };
      };
    };
  };
};
