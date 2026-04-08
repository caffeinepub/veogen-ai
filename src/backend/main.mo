import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Storage "mo:caffeineai-object-storage/Storage";
import VideoJobMixin "mixins/videojob-api";
import Types "types/videojob";
import List "mo:core/List";

actor {
  // State: list of all video jobs
  let jobs = List.empty<Types.VideoJobInternal>();

  // State: auto-incrementing job ID counter
  let nextId = { var value : Nat = 0 };

  // Object storage infrastructure (for video file references)
  include MixinObjectStorage();

  // Video job management API
  include VideoJobMixin(jobs, nextId);
};
